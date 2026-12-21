import{j as t}from"./iframe-Ck8A6HX2.js";import{I as m}from"./index-BxPUIkPp.js";import{A as n}from"./index-CWu5GUMp.js";import{U as o,h as p}from"./index-CS72TZ3_.js";import{G as a}from"./index-BY38L2xC.js";import{T as d}from"./index-Ym31ZQmT.js";import{L as s}from"./ListItemAvatar-CB9QHM5c.js";import{L as c,a as l}from"./ListItemText-DrEkXlKy.js";import{L as u}from"./ListItem-cM-xUoaH.js";import{L}from"./ListItemButton-CQx37Dpb.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-5J08Mj8n.js";import"./memoTheme-BWeR59qY.js";import"./styled-DhfmUvp6.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-DTT-tqm8.js";import"./useTimeout-CTUA0El3.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useForkRef-aEE3WoD_.js";import"./useEventCallback-BVhMiPD1.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D4quAWhU.js";import"./Tooltip-CA3rWo6c.js";import"./useTheme-B_L7pxW8.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useControlled-BqgD9Bkf.js";import"./getReactElementRef-BqhwdeVp.js";import"./Portal-CYaS5XGM.js";import"./utils-DmAOCkep.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DnnyyIE9.js";import"./Button-CaTIQj5d.js";import"./index-DuDFrdqc.js";import"./index-Dlzxhcu9.js";import"./___vite-browser-external_commonjs-proxy-CHrKM0li.js";import"./index-CY8VLdQ2.js";import"./Avatar-Bwav68TX.js";import"./createSvgIcon-CUYFey3A.js";import"./SvgIcon-Di9kDAUc.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-C_ehpzQw.js";import"./Grid-B9LmbPyx.js";import"./isMuiElement-Bry5Ykw5.js";import"./styled-BXO3mcO8.js";import"./Stack-DnOMQL-S.js";import"./Container-DpdKrPQ_.js";import"./Typography-BzHr2_c_.js";import"./List-o3uPzDQi.js";import"./ListItemText-D2evwu2D.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-CKQP4aZe.js";import"./ListItemButton-CGplspmX.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};
