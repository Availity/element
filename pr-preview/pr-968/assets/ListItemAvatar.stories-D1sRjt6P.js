import{j as t}from"./iframe-CrcGLVvk.js";import{I as m}from"./index-CdhoJlJC.js";import{A as n}from"./index-chslo_un.js";import{U as o,h as p}from"./index-DkQayJH2.js";import{G as a}from"./index-P_K2z3wz.js";import{T as d}from"./index-C2aqIxrC.js";import{L as s}from"./ListItemAvatar-DaWYDDsb.js";import{L as c,a as l}from"./ListItemText-Cin53sLa.js";import{L as u}from"./ListItem-eGp3LDlk.js";import{L}from"./ListItemButton-QWzbMY4d.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-QAJW_pwM.js";import"./memoTheme-B7DToaOQ.js";import"./styled-CAv6Cwvf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-D4z_Oc5J.js";import"./useTimeout-CFB_-B2l.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useForkRef-BK-zK7i-.js";import"./useEventCallback-BZJsM_5Q.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D0l-C9lG.js";import"./Tooltip-B7iTFHJu.js";import"./useTheme-CpHUuxFr.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useControlled-D92KEtLh.js";import"./getReactElementRef-V9_q86je.js";import"./Portal-BjmOH2BQ.js";import"./utils-D1FK6Wct.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BTZ5wTmc.js";import"./Button-Bh9og0C_.js";import"./index-BSCwalfK.js";import"./index-Q4uRW9PH.js";import"./___vite-browser-external_commonjs-proxy-DvhErLNY.js";import"./index-CY8VLdQ2.js";import"./Avatar-Bb357M0J.js";import"./createSvgIcon-BxrC3rSt.js";import"./SvgIcon-D5X2RMUi.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-BwSR6p7D.js";import"./Grid-_VTgVqaI.js";import"./isMuiElement-s4bY2oQx.js";import"./styled-C-WwLZ0Z.js";import"./Stack-UR4xro09.js";import"./Container-DAQ5mtxY.js";import"./Typography-CunPPS84.js";import"./List-xpgiDFGx.js";import"./ListItemText-CLtss_TH.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-C4hUibCk.js";import"./ListItemButton-C_RNx5ae.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
