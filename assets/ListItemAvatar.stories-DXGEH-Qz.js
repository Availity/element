import{j as t}from"./iframe-BkU53T4l.js";import{I as m}from"./index-CnfOWSdq.js";import{A as n}from"./index-6HdOHeMx.js";import{U as o,h as p}from"./index-DWUdtruP.js";import{G as a}from"./index-ohe2PDl2.js";import{T as d}from"./index-CS2gu6cd.js";import{L as s}from"./ListItemAvatar-CJTXwicB.js";import{L as c,a as l}from"./ListItemText-BKUbYCPj.js";import{L as u}from"./ListItem-CXcdb7PG.js";import{L}from"./ListItemButton-CAmpkaLh.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-inatZj9F.js";import"./memoTheme-Cd9-de7r.js";import"./styled-99esNAQw.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-Dj7FOKxw.js";import"./useTimeout-Bc3sD9XT.js";import"./TransitionGroupContext-BUU_X3zo.js";import"./useForkRef-ZxxzX6XQ.js";import"./useEventCallback-Cw--V-7I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DhT-3VKf.js";import"./Tooltip-gAIzOL7L.js";import"./useTheme-Bog8EVdq.js";import"./useSlot-BeKmRYat.js";import"./mergeSlotProps-CmYC7_5y.js";import"./useControlled-Bjt8x-CI.js";import"./getReactElementRef-B7Cihi_P.js";import"./Portal-BwdJxTtw.js";import"./utils-32PDFaga.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BW3xkgL9.js";import"./Button-BhmiHksV.js";import"./index-D430yYsB.js";import"./index-DOOEyGwd.js";import"./___vite-browser-external_commonjs-proxy-CY5tF8j7.js";import"./index-CY8VLdQ2.js";import"./Avatar-zoWzhOUV.js";import"./createSvgIcon-CK2F1zku.js";import"./SvgIcon-C69MZahl.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-B96LI_0l.js";import"./Grid-BLS0YqIg.js";import"./isMuiElement-DIX3yyPf.js";import"./styled-DWLxreUg.js";import"./Stack-D_M7tJ1g.js";import"./Container-B1P3NTXt.js";import"./Typography-bszYh8SQ.js";import"./List-BN27mwA2.js";import"./ListItemText-PPvIeHCO.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-ytUid5Dy.js";import"./ListItemButton-Tq2P_2fO.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
