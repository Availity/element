import{j as t}from"./iframe-DEwNl1IT.js";import{I as m}from"./index-DTc40CnK.js";import{A as n}from"./index-B8J6D1AL.js";import{U as o,h as p}from"./index-Bmk50wQa.js";import{G as a}from"./index-AiP6uNAS.js";import{T as d}from"./index-Cbw5ZG8W.js";import{L as s}from"./ListItemAvatar-T6CldOFo.js";import{L as c,a as l}from"./ListItemText-Cb8zer-L.js";import{L as u}from"./ListItem-BCgl_ENh.js";import{L}from"./ListItemButton-KHwiv4F9.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-RkphIPYI.js";import"./memoTheme-C6aXkHSj.js";import"./styled-DdHYw6NL.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useForkRef-a_yXsRRH.js";import"./useEventCallback-D7_boqTZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./useTheme-CeJBKDgs.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useControlled-Cb-TnRBP.js";import"./getReactElementRef-CWyjPX9r.js";import"./Portal-1f_d1lX5.js";import"./utils-DNZV8bY7.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BhFa_Mle.js";import"./Button-CMbTLkUB.js";import"./index-DiJrXzbI.js";import"./index-D8wyTVxl.js";import"./___vite-browser-external_commonjs-proxy-B7E2piVq.js";import"./index-CY8VLdQ2.js";import"./Avatar-CwB9fU7h.js";import"./createSvgIcon--xgfodYY.js";import"./SvgIcon-BmZDOV7P.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-DQU2eVjh.js";import"./Grid-CNNmiLPu.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-CvUbM0bz.js";import"./Stack-BdH_g2KO.js";import"./Container-CH-DVXBq.js";import"./Typography-CyI4pVrr.js";import"./List-BnXEh5U5.js";import"./ListItemText-BSWZpdRL.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-DaoVDRwk.js";import"./ListItemButton-B-qB76lv.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
